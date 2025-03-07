import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { LinkService } from '../link-service.service';
import { takeUntil } from 'rxjs';

@Component({
  selector: 'app-list',
  imports: [],
  templateUrl: './list.component.html',
  styleUrl: './list.component.css',
})
export class ListComponent implements OnInit {
  datatable: WritableSignal<string | null> = signal(null);
  constructor(private linkservice: LinkService) {}

  convertJSONToTable(mydata: Object) {
    const headers = ['identifier', 'type', 'content', 'views'];
    let table = '<table><thead><tr>';
    headers.forEach((header) => (table += `<th>${header}</th>`));
    table += '</tr></thead><tbody>';

    let contents = Object.values(mydata);

    for (let resource of contents) {
      table += '<tr>';
      table += (('<td>' + resource.vanity) as string) + '</td>';
      table += (('<td>' + resource.resource_type.type) as string) + '</td>';
      table += (('<td>' + resource.resource_type.content) as string) + '</td>';
      table += (('<td>' + resource.views) as string) + '</td>';
      table += '</tr>';
    }

    table += '</tbody></table>';
    this.datatable.set(table);
    let mydocument = document ? document : Object();
    //mydocument.getElementById('table-container').innerHTML = this.datatable();
  }

  ngOnInit() {
    //subcribe to service get method

    const myobserver = {
      next: (JSONdata: any) => this.convertJSONToTable(JSONdata as Object),
      error: (err: any) => console.error('Error:', err),
    };
    this.linkservice.getResources().subscribe(myobserver);
  }
}

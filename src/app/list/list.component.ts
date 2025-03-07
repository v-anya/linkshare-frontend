import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { LinkService } from '../link-service.service';


interface Resource {
  resource_type: {
    type: string;
    content: string;
  };
  vanity: string;
  expires_in: number | null;
  expires_at: string | null;
  views: number;
}


@Component({
  selector: 'app-list',
  imports: [],
  templateUrl: './list.component.html',
  styleUrl: './list.component.css',
})
export class ListComponent implements OnInit {

  tabledata: WritableSignal<Resource[] | null> = signal(null);
  constructor(private linkservice: LinkService) {}


  ngOnInit() {
    //subcribe to service get method

    const myobserver = {

      next: (JSONdata: any) =>
        this.tabledata.set(Object.values(JSONdata as Object)),

      error: (err: any) => console.error('Error:', err),
    };
    this.linkservice.getResources().subscribe(myobserver);
  }
}

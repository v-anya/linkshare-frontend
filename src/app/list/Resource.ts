export interface Resource {
  resource_type: {
    type: string;
    content: string;
  };
  vanity: string;
  expires_in: number | null;
  expires_at: string | null;
  views: number;
}

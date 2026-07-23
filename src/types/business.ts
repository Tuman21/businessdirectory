export type WebsiteBusiness = {
  id: string;
  name: string;
  imageUrl: string;
  link: string;
  type: "website";
};

export type PhoneBusiness = {
  id: string;
  name: string;
  imageUrl: string;
  phone: string;
  type: "phone";
};

export type Business = WebsiteBusiness | PhoneBusiness;

export type BusinessesConfig = {
  businesses: Business[];
};

export interface Organization {
    company_name: string;
    address: string;
    phone_number: string;
    contact_person: string;
    email: string;
    logo: File | Blob | null | any;

    [key: string]: string | any;
}

export interface CreateOrganizationRequest {
    company_name: string,
    organization_type: "public",
    country_of_registration: string,
    registration_number: string,
    vat_number: string,
    ticker_symbol: string,
    organization_website: string,
    main_contact_first_name: string,
    main_contact_surname: string,
    main_contact_business_email: string,
    main_contact_mobile_phone: string
}
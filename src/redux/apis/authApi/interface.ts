export interface IAuthenticationResponse {
  access_token: string;
  refresh_token: string;
  token_type: 'bearer';
  user_role: string;
}

export interface IAddressInfo {
  street: string;
  city: string;
  state: string;
  country: string;
  zip_code: string;
}

export interface IRegisterUserArgs {
  email: string;
  full_name: string;
  phone: string;
  password: string;
  full_address: string;
  street: string;
  city: string;
  state: string;
  country: string;
  zip_code: string;
}

export interface ILoginWithEmailArgs {
  email: string;
  password: string;
}

export interface IAuthenticateWithGoogleArgs {
  id_token: string;
}

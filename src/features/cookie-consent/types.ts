export type CookieConsentCopy = {
  title: string;
  message: string;
  accept: string;
  reject: string;
  policy: string;
  manage: string;
  statusOn: string;
  statusOff: string;
};

export type CookiePolicySection = {
  title: string;
  text: string;
};

export type CookiePolicyCopy = {
  title: string;
  backToHome: string;
  intro: string;
  sections: CookiePolicySection[];
};

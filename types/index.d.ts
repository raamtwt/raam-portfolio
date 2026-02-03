type UrlRoute = {
  type: "route";
  title: string;
  icon: React.ReactNode | any;
  href: string;
};

type UrlSocial = {
  type?: "social";
  title: string;
  icon: React.ReactNode | any;
  href: string;
  rel?: string;
  target?: string;
};

type ThemeOption = {
  type: "theme";
  title: string;
  icon: React.ReactNode | any;
  value: string;
};

type LinkItem = UrlRoute | UrlSocial | ThemeOption;

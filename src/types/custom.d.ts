declare module "*.jpg" {
  const value: string;
  export default value;
}

// Global stylesheets are imported only for their side effects (App.scss in the root layout)
declare module "*.scss";

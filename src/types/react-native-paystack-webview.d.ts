declare module "react-native-paystack-webview" {
  import * as React from "react";
  import { ViewProps } from "react-native";

  export interface PaystackWebViewProps extends ViewProps {
    paystackKey: string;
    amount: number;
    billingEmail: string;
    billingMobile?: string;
    billingName?: string;
    currency?: string;
    activityIndicatorColor?: string;
    onSuccess: (res: any) => void;
    onCancel: (e: any) => void;
    autoStart?: boolean;
  }

  export default class PaystackWebView extends React.Component<
    PaystackWebViewProps
  > {}
}

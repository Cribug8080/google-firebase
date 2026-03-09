"use client";

import { useEffect } from "react";
import { auth } from "@/lib/firebase";
import * as firebaseui from "firebaseui";
import "firebaseui/dist/firebaseui.css";
import "firebase/auth";

const FirebaseUIComponent = () => {
  useEffect(() => {
    // 初始化FirebaseUI
    let ui = firebaseui.auth.AuthUI.getInstance();
    if (!ui) {
      ui = new firebaseui.auth.AuthUI(auth);
    }

    // 强制启动UI
    if (!auth.currentUser) {
      ui.start("#firebaseui-auth-container", {
        signInFlow: "popup",
        signInSuccessUrl: "/dashboard",
        signInOptions: [
          {
            provider: "google.com",
            scopes: ["profile", "email"],
          },
          {
            provider: "github.com",
          },
          {
            provider: "facebook.com",
          },
          "emailLink",
        ],
        // 使用 acUiConfig 来定制UI
        credentialHelper: firebaseui.auth.CredentialHelper.NONE,
      });
    }
  }, []);

  return <div id="firebaseui-auth-container" />;
};

export default FirebaseUIComponent;

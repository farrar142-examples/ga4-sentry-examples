'use client'
import { useEffect } from "react";
import * as Sentry from "@sentry/nextjs";
const CustomErrorPage = () => {

  useEffect(() => {

    Sentry.captureMessage("This is a custom error page message", "info");
    throw new Error("This is a custom error page error");

  }, [])
  return <></>
}

export default CustomErrorPage;

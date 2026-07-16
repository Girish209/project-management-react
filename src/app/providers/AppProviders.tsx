import { type ReactNode } from "react";

import { Provider } from "react-redux";
import { QueryClientProvider } from "@tanstack/react-query";

import { ColorSchemeScript, MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";

import { store } from "../store/store";
import { queryClient } from "./queryClient";

interface Props {
  children: ReactNode;
}

export default function AppProviders({ children }: Props) {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <ColorSchemeScript />
        <MantineProvider
          defaultColorScheme="auto"
          theme={{
            primaryColor: "violet",
          }}
        >
          <Notifications />
          {children}
        </MantineProvider>
      </QueryClientProvider>
    </Provider>
  );
}

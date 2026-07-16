import { Tabs, Title } from "@mantine/core";
import SettingGeneralTab from "../tabs/SettingGeneralTab";
import SettingBillingTab from "../tabs/SettingBillingTab";
import SettingSecurityTab from "../tabs/SettingSecurityTab";
import SettingNotificationsTab from "../tabs/SettingNotificationTab";
import SettingAppearanceTab from "../tabs/SettingAppearanceTab";


export default function OrganizationSettings(){
    return (
      <>
        <Title mb="lg">Settings</Title>
        <Tabs defaultValue="general">
          <Tabs.List>
            <Tabs.Tab value="general">General</Tabs.Tab>
            <Tabs.Tab value="billing">Billing</Tabs.Tab>
            <Tabs.Tab value="security">Security</Tabs.Tab>
            <Tabs.Tab value="notifications">Notifications</Tabs.Tab>
            <Tabs.Tab value="appearance">Appearance</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value="general">
            <SettingGeneralTab />
          </Tabs.Panel>
          <Tabs.Panel value="billing">
            <SettingBillingTab />
          </Tabs.Panel>
          <Tabs.Panel value="security">
            <SettingSecurityTab />
          </Tabs.Panel>
          <Tabs.Panel value="notifications">
            <SettingNotificationsTab />
          </Tabs.Panel>
          <Tabs.Panel value="appearance">
            <SettingAppearanceTab />
          </Tabs.Panel>
        </Tabs>
      </>
    );
}
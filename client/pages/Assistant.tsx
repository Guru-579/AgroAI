import AppLayout from "@/components/layout/AppLayout";
import AssistantChat from "@/components/assistant/AssistantChat";
import { useLocationManager } from "@/hooks/useLocationManager";

export default function AssistantPage() {
  const { request } = useLocationManager();
  return (
    <AppLayout onDetectLocation={request}>
      <div className="mx-auto max-w-4xl">
        <AssistantChat />
      </div>
    </AppLayout>
  );
}

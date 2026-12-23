"use client";

import { useEffect, useState } from "react";
import { Button, Card, Field, Input } from "@/components/ui";
import type { ConnectorView } from "@/lib/client-types";

type CmsPreset = { provider: string; label: string; fields: { key: string; label: string; placeholder: string }[] };
type CmsData = { presets: CmsPreset[]; connectors: ConnectorView[] };
type TestResult = { status: string; detail: string; payload?: unknown };

export default function CmsPage() {
  const [data, setData] = useState<CmsData | null>(null);
  const [result, setResult] = useState<TestResult | null>(null);

  const load = () => fetch("/api/cms").then((r) => r.json()).then(setData);
  useEffect(() => { load(); }, []);

  const save = async (connector: ConnectorView, config: Record<string, string>, enabled: boolean) => {
    await fetch("/api/cms", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: connector.id, config, enabled }),
    });
    load();
  };

  const test = async (id: string) => {
    const res = await fetch("/api/cms/test", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    setResult(await res.json());
  };

  if (!data) return <p className="text-sm text-muted">Loading connectors…</p>;

  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm font-semibold text-forest">Send articles where your site already lives</p>
        <h1 className="text-4xl">CMS connectors</h1>
        <p className="mt-2 text-sm text-muted">Published articles also appear on the live <a className="underline" href="/sitemap.xml">/sitemap.xml</a> endpoint.</p>
      </div>
      <div className="grid gap-4">
        {data.connectors.map((connector) => {
          const preset = data.presets.find((p) => p.provider === connector.provider);
          const config = JSON.parse(connector.config_json || "{}") as Record<string, string>;
          return (
            <ConnectorCard
              key={connector.id}
              connector={connector}
              preset={preset}
              config={config}
              onSave={save}
              onTest={test}
            />
          );
        })}
      </div>
      {result && (
        <Card className="p-4">
          <p className="text-sm font-medium">Last test: {result.status}</p>
          <p className="mt-1 text-sm text-muted">{result.detail}</p>
          {result.payload != null && <pre className="mt-3 overflow-x-auto rounded-2xl bg-paper-2 p-3 text-[11px] text-ink-soft">{JSON.stringify(result.payload, null, 2)}</pre>}
        </Card>
      )}
    </div>
  );
}

function ConnectorCard({
  connector,
  preset,
  config,
  onSave,
  onTest,
}: {
  connector: ConnectorView;
  preset?: CmsPreset;
  config: Record<string, string>;
  onSave: (connector: ConnectorView, config: Record<string, string>, enabled: boolean) => void;
  onTest: (id: string) => void;
}) {
  const [local, setLocal] = useState<Record<string, string>>(config);
  const [enabled, setEnabled] = useState(Boolean(connector.enabled));
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl">{preset?.label || connector.provider}</h2>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={enabled} onChange={(e) => setEnabled(e.target.checked)} /> Enabled</label>
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {(preset?.fields || []).map((field) => (
          <Field key={field.key} label={field.label}>
            <Input value={local[field.key] || ""} placeholder={field.placeholder} onChange={(e) => setLocal({ ...local, [field.key]: e.target.value })} />
          </Field>
        ))}
      </div>
      <div className="mt-4 flex gap-2">
        <Button onClick={() => onSave(connector, local, enabled)}>Save</Button>
        <Button variant="secondary" onClick={() => onTest(connector.id)}>Send live test payload</Button>
      </div>
      {connector.last_test_status && <p className="mt-2 text-xs text-muted">Last status: {connector.last_test_status}</p>}
    </Card>
  );
}

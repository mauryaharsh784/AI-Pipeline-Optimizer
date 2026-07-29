import { useEffect, useState } from 'react'
import type { Settings as SettingsType } from '@/types'
import { Check } from 'lucide-react'

const DEFAULT_SETTINGS: SettingsType = {
  model: 'claude-sonnet-4-6',
  temperature: 0.4,
  maxTokens: 4096,
  topKDocuments: 5,
  summaryLength: 180,
  enableCache: true,
  enableRetries: true,
  darkMode: true,
}

const MODELS = ['claude-sonnet-4-6', 'claude-opus-4-8', 'claude-haiku-4-5', 'gpt-4.1', 'gemini-2.5-pro']

const STORAGE_KEY = 'pipeline-optimizer-settings'

function Toggle({ checked, onChange, label, description }: { checked: boolean; onChange: (v: boolean) => void; label: string; description: string }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div>
        <p className="text-sm font-medium text-text">{label}</p>
        <p className="text-xs text-text-faint">{description}</p>
      </div>
      <button
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`focus-ring relative h-6 w-11 shrink-0 rounded-full transition-colors ${checked ? 'bg-primary' : 'bg-white/10'}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white transition-transform ${checked ? 'translate-x-5' : 'translate-x-0'}`}
        />
      </button>
    </div>
  )
}

function SliderField({ label, value, min, max, step, unit, onChange }: { label: string; value: number; min: number; max: number; step: number; unit?: string; onChange: (v: number) => void }) {
  return (
    <div className="py-3">
      <div className="mb-2 flex items-center justify-between">
        <label className="text-sm font-medium text-text">{label}</label>
        <span className="font-mono text-xs text-text-muted">
          {value}
          {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="focus-ring w-full accent-primary"
      />
    </div>
  )
}

export function Settings() {
  const [settings, setSettings] = useState<SettingsType>(DEFAULT_SETTINGS)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      try {
        setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(raw) })
      } catch {
        // ignore malformed local storage
      }
    }
  }, [])

  function update<K extends keyof SettingsType>(key: K, value: SettingsType[K]) {
    setSettings((s) => ({ ...s, [key]: value }))
    setSaved(false)
  }

  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="mt-2 text-sm text-text-muted">Tune the model and pipeline behavior used for every run.</p>
      </div>

      <div className="glass rounded-2xl p-5 sm:p-6">
        <h3 className="mb-1 text-sm font-semibold">Model</h3>
        <p className="mb-3 text-xs text-text-faint">The model used for planning, retrieval judging, and synthesis.</p>
        <select
          value={settings.model}
          onChange={(e) => update('model', e.target.value)}
          className="focus-ring w-full rounded-xl border border-white/10 bg-surface-2/80 px-4 py-2.5 text-sm"
        >
          {MODELS.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

      <div className="glass divide-y divide-white/5 rounded-2xl p-5 sm:p-6">
        <SliderField label="Temperature" value={settings.temperature} min={0} max={1} step={0.05} onChange={(v) => update('temperature', v)} />
        <SliderField label="Max tokens" value={settings.maxTokens} min={256} max={16384} step={256} onChange={(v) => update('maxTokens', v)} />
        <SliderField label="Top-K documents" value={settings.topKDocuments} min={1} max={20} step={1} onChange={(v) => update('topKDocuments', v)} />
        <SliderField label="Summary length" value={settings.summaryLength} min={40} max={600} step={20} unit=" tok" onChange={(v) => update('summaryLength', v)} />
      </div>

      <div className="glass divide-y divide-white/5 rounded-2xl p-5 sm:p-6">
        <Toggle
          checked={settings.enableCache}
          onChange={(v) => update('enableCache', v)}
          label="Enable prompt caching"
          description="Cache the shared system prompt across agent hops."
        />
        <Toggle
          checked={settings.enableRetries}
          onChange={(v) => update('enableRetries', v)}
          label="Enable automatic retries"
          description="Retry failed LLM and retrieval calls with backoff."
        />
        <Toggle
          checked={settings.darkMode}
          onChange={(v) => update('darkMode', v)}
          label="Dark mode"
          description="This dashboard is designed dark-mode-first."
        />
      </div>

      <button
        onClick={save}
        className="focus-ring inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition-transform hover:scale-[1.01]"
      >
        {saved ? <Check size={15} /> : null}
        {saved ? 'Saved' : 'Save settings'}
      </button>
    </div>
  )
}

import {
  Activity,
  Fan,
  Leaf,
  Minus,
  Plus,
  RotateCcw,
  Snowflake,
  Thermometer,
  Wind,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Cockpit, PageHeading } from "./cockpit";
import { useClimate } from "./climate-state";

function adjustTemperature(current: number, change: number) {
  return Math.min(30, Math.max(16, current + change));
}

function ClimatePanel() {
  const climate = useClimate();

  const zones = [
    {
      name: "Driver",
      value: climate.driver,
      set: climate.setDriver,
    },
    {
      name: "Passenger",
      value: climate.passenger,
      set: climate.setPassenger,
    },
  ];

  const options = [
    {
      name: "Air conditioning",
      icon: Snowflake,
      value: climate.ac,
      set: climate.setAc,
    },
    {
      name: "Automatic climate",
      icon: Activity,
      value: climate.auto,
      set: climate.setAuto,
    },
    {
      name: "Front windscreen defrost",
      icon: Wind,
      value: climate.defrost,
      set: climate.setDefrost,
    },
    {
      name: "Air recirculation",
      icon: RotateCcw,
      value: climate.recirculation,
      set: climate.setRecirculation,
    },
  ];

  return (
    <section className="glass-panel climate-panel">
      <header className="panel-title">
        <h2>
          <Snowflake className="climate-title-icon" />
          Climate Control
        </h2>
        <span className={`climate-live-pill ${climate.ac ? "active" : ""}`}>
          {climate.ac ? "A/C ON" : "A/C OFF"}
        </span>
      </header>

      <div className="climate-intro">
        <Thermometer size={14} />
        Dual-zone climate
      </div>

      <div className="temperature-grid">
        {zones.map((zone) => (
          <div className="temperature-zone" key={zone.name}>
            <div className="zone-label">{zone.name.toUpperCase()}</div>

            <div className="temp-value">
              {zone.value}
              <sup>°C</sup>
            </div>

            <div className="temp-controls">
              <Button
                variant="cockpit"
                size="icon"
                aria-label={`Decrease ${zone.name} temperature`}
                onClick={() =>
                  zone.set(adjustTemperature(zone.value, -1))
                }
              >
                <Minus />
              </Button>

              <Button
                variant="cockpit"
                size="icon"
                aria-label={`Increase ${zone.name} temperature`}
                onClick={() =>
                  zone.set(adjustTemperature(zone.value, 1))
                }
              >
                <Plus />
              </Button>
            </div>
          </div>
        ))}
      </div>

      <div className="fan-section">
        <div className="fan-heading">
          <span>
            <Fan size={16} />
            Fan speed
          </span>
          <small>Level {climate.fan}</small>
        </div>

        <div className="fan-slider">
          <Fan size={14} />
          <Slider
            min={0}
            max={7}
            step={1}
            value={[climate.fan]}
            onValueChange={(values) => {
              const value = values[0];

              if (value !== undefined) {
                climate.setFan(value);
                climate.setAuto(false);
              }
            }}
            aria-label="Fan speed"
          />
          <Fan size={20} />
        </div>

        <div className="fan-scale">
          {Array.from({ length: 8 }, (_, index) => (
            <span key={index}>{index}</span>
          ))}
        </div>
      </div>

      <div className="climate-options">
        {options.map((option) => {
          const Icon = option.icon;

          return (
            <div
              key={option.name}
              className={`climate-option ${option.value ? "enabled" : ""}`}
            >
              <span>
                <Icon />
                {option.name}
              </span>

              <Switch
                aria-label={option.name}
                checked={option.value}
                onCheckedChange={option.set}
              />
            </div>
          );
        })}
      </div>

      <div className="climate-footer">
        <Leaf size={13} />
        Cabin comfort, intelligently balanced
      </div>
    </section>
  );
}

export function Climate() {
  return (
    <Cockpit>
      <PageHeading
        title="Climate Control"
        subtitle="Manage your cabin temperature and airflow."
        badge="CLIMATE SYSTEM"
      />

      <div className="climate-layout">
        <ClimatePanel />
      </div>
    </Cockpit>
  );
}

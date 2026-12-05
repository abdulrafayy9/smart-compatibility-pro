export function toSlug(str: string) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

const CATEGORIES: [RegExp, string, string][] = [
  [/\bhub\b/i, 'Hub', '📡'],
  [/thermostat/i, 'Climate', '🌡️'],
  [/lock|encode|u-bolt/i, 'Lock', '🔒'],
  [/cam|doorbell|blink|argus/i, 'Camera', '📷'],
  [/plug|energy/i, 'Plug', '🔌'],
  [/bulb|light|\bled\b|strip|dimmer|backlight|nanoleaf/i, 'Lighting', '💡'],
  [/curtain/i, 'Blinds', '🪟'],
  [/garage/i, 'Garage', '🚪'],
  [/valve/i, 'Water', '💧'],
  [/sensor/i, 'Sensor', '🔎'],
  [/sonos/i, 'Speaker', '🔊'],
  [/relay|sonoff|controller/i, 'Switch', '⚙️'],
];

export function categoryOf(device: string) {
  const hit = CATEGORIES.find(([re]) => re.test(device));
  return { label: hit?.[1] ?? 'Device', icon: hit?.[2] ?? '🏠' };
}
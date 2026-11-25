// The illustrative day that the home page follows: Tuesday 9 January, in San
// Francisco.

export type Activity = "walk" | "cycle" | "train" | "drive" | "place";

// Route styles mirror the app: dotted walking, dashed cycling, a heavier train line.
export const ACTIVITIES: Record<
  Activity,
  {
    color: string;
    width: number;
    border: "dotted" | "dashed" | "solid";
    icon: string;
    name: string;
  }
> = {
  walk: {
    color: "var(--walk)",
    width: 4,
    border: "dotted",
    icon: "directions_walk",
    name: "Walk",
  },
  cycle: {
    color: "var(--cycle)",
    width: 4,
    border: "dashed",
    icon: "directions_bike",
    name: "Cycle",
  },
  train: {
    color: "var(--train)",
    width: 5,
    border: "solid",
    icon: "train",
    name: "Train",
  },
  drive: {
    color: "var(--drive)",
    width: 4,
    border: "solid",
    icon: "directions_car",
    name: "Drive",
  },
  place: {
    color: "var(--place)",
    width: 4,
    border: "solid",
    icon: "location_on",
    name: "At a place",
  },
};

export type DayPart = { kind: Activity; name: string; minutes: number };

// A workday in San Francisco. Home and Work stay generic; the other places are
// real public places.
export const SAMPLE_DAY: DayPart[] = [
  { kind: "place", name: "Home", minutes: 430 },
  { kind: "walk", name: "Walk", minutes: 15 },
  { kind: "place", name: "Mission Dolores Park", minutes: 30 },
  { kind: "walk", name: "Walk", minutes: 15 },
  { kind: "train", name: "Train", minutes: 22 },
  { kind: "place", name: "Work", minutes: 223 },
  { kind: "walk", name: "Walk", minutes: 12 },
  { kind: "place", name: "Ferry Building", minutes: 48 },
  { kind: "walk", name: "Walk", minutes: 12 },
  { kind: "place", name: "Work", minutes: 243 },
  { kind: "drive", name: "Drive", minutes: 28 },
  { kind: "place", name: "Home", minutes: 362 },
];

/** The totals of the sample day. The distance is illustrative. */
export const DAY_TOTALS = { km: 15.8, motion: "1h 44m", places: 4 };

/** A map point: 2048 units to a degree of latitude, from 122.45° W and 37.81° N. */
export type Point = [x: number, y: number];
export type Mode = "walk" | "train" | "drive";

// A degree of longitude is shorter at this latitude.
const X_SCALE = 2048 * Math.cos((37.77 * Math.PI) / 180);

const at = (lat: number, lng: number): Point => [
  (lng + 122.45) * X_SCALE,
  (37.81 - lat) * 2048,
];

/** The latitude and longitude of a map point. */
export const toLatLng = ([x, y]: Point): [lat: number, lng: number] => [
  37.81 - y / 2048,
  x / X_SCALE - 122.45,
];

export const HOME = at(37.7502, -122.4337);
export const DOLORES_PARK = at(37.7596, -122.4269);
export const STATION = at(37.7524, -122.4184);
export const WORK = at(37.7905, -122.399);
export const FERRY_BUILDING = at(37.7955, -122.3937);

const LUNCH_WALK = [
  WORK,
  at(37.7924, -122.3967),
  at(37.7944, -122.3946),
  FERRY_BUILDING,
];

// The routes of the day, in order. They are illustrative, not exact roads.
export const JOURNEYS: { mode: Mode; points: Point[]; opacity?: number }[] = [
  {
    mode: "walk",
    points: [HOME, at(37.7535, -122.4318), at(37.7572, -122.429), DOLORES_PARK],
  },
  {
    mode: "walk",
    points: [
      DOLORES_PARK,
      at(37.7575, -122.4236),
      at(37.7532, -122.4212),
      STATION,
    ],
  },
  {
    // BART, from 24th St Mission under Mission Street and Market Street.
    mode: "train",
    points: [
      STATION,
      at(37.765, -122.4197),
      at(37.7796, -122.4139),
      at(37.7844, -122.4079),
      at(37.7894, -122.4013),
      WORK,
    ],
  },
  { mode: "walk", points: LUNCH_WALK },
  {
    mode: "drive",
    points: [
      WORK,
      at(37.785, -122.403),
      at(37.777, -122.416),
      at(37.769, -122.4222),
      at(37.76, -122.4215),
      at(37.752, -122.4225),
      at(37.751, -122.43),
      HOME,
    ],
    // The way back sits back, so the day reads first.
    opacity: 0.5,
  },
];

/** The drive home from work: 17:30 to 17:58, 6.6 km. */
export const HOME_DRIVE = JOURNEYS[4].points;
export const HOME_DRIVE_KM = 6.6;

/** Every point of the day, to fit a map to the whole day. */
export const DAY_POINTS = JOURNEYS.flatMap((journey) => journey.points);

/** Stays sit back at reduced opacity so the movement reads first. */
export const STAY_OPACITY = 0.32;

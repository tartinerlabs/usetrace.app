// The illustrative day that the home page follows: Tuesday 9 January, in San Francisco.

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

// A day in San Francisco, from the Mission out to the ocean and up Twin Peaks.
// Public places have their real names. Home stays generic, so the sample shows
// no one's real home or work.
export const SAMPLE_DAY: DayPart[] = [
  { kind: "place", name: "Home", minutes: 520 },
  { kind: "walk", name: "Walk", minutes: 7 },
  { kind: "train", name: "Train", minutes: 9 },
  { kind: "walk", name: "Walk", minutes: 7 },
  { kind: "place", name: "SFMOMA", minutes: 200 },
  { kind: "drive", name: "Drive", minutes: 35 },
  { kind: "place", name: "Ocean Beach", minutes: 162 },
  { kind: "drive", name: "Drive", minutes: 20 },
  { kind: "place", name: "Twin Peaks", minutes: 135 },
  { kind: "drive", name: "Drive", minutes: 15 },
  { kind: "place", name: "Home", minutes: 330 },
];

/** The totals of the sample day, the same as in the app's designs. */
export const DAY_TOTALS = { km: 33.8, motion: "1h 33m", places: 4 };

/** A map point: 2048 units to a degree of latitude, from 122.55° W and 37.82° N. */
export type Point = [x: number, y: number];
export type Mode = "walk" | "train" | "drive";

// A degree of longitude is shorter at this latitude.
const X_SCALE = 2048 * Math.cos((37.77 * Math.PI) / 180);

const at = (lat: number, lng: number): Point => [
  (lng + 122.55) * X_SCALE,
  (37.82 - lat) * 2048,
];

/** The latitude and longitude of a map point. */
export const toLatLng = ([x, y]: Point): [lat: number, lng: number] => [
  37.82 - y / 2048,
  x / X_SCALE - 122.55,
];

export const HOME = at(37.7555, -122.4205);
/** 24th St Mission BART. */
export const STATION = at(37.7522, -122.4185);
export const MUSEUM = at(37.7859, -122.4009);
export const OCEAN_BEACH = at(37.7604, -122.5097);
/** Christmas Tree Point, the lookout on Twin Peaks. */
export const TWIN_PEAKS = at(37.7529, -122.4476);

// The routes of the day, in order, along Apple Maps routes and the BART line.
export const JOURNEYS: { mode: Mode; points: Point[]; opacity?: number }[] = [
  {
    mode: "walk",
    points: [HOME, at(37.7522, -122.4196), STATION],
  },
  {
    mode: "train",
    points: [
      STATION,
      at(37.765, -122.4197),
      at(37.7796, -122.4138),
      at(37.7844, -122.4079),
      at(37.7892, -122.4015),
    ],
  },
  {
    mode: "walk",
    points: [at(37.7892, -122.4015), at(37.787, -122.4), MUSEUM],
  },
  {
    mode: "drive",
    points: [
      MUSEUM,
      at(37.787, -122.4),
      at(37.7862, -122.399),
      at(37.7832, -122.4027),
      at(37.7803, -122.3997),
      at(37.7749, -122.4064),
      at(37.769, -122.4064),
      at(37.7703, -122.4216),
      at(37.7723, -122.4236),
      at(37.7758, -122.4243),
      at(37.7722, -122.4524),
      at(37.7709, -122.4553),
      at(37.7682, -122.4552),
      at(37.7663, -122.4603),
      at(37.7641, -122.5084),
      at(37.7622, -122.5082),
      at(37.7621, -122.5096),
      OCEAN_BEACH,
    ],
  },
  {
    mode: "drive",
    points: [
      OCEAN_BEACH,
      at(37.764, -122.5099),
      at(37.766, -122.4643),
      at(37.7537, -122.4638),
      at(37.7481, -122.4588),
      at(37.7468, -122.4589),
      at(37.7455, -122.4516),
      at(37.7464, -122.4477),
      at(37.7481, -122.4477),
      at(37.748, -122.445),
      at(37.7492, -122.4448),
      at(37.7503, -122.4467),
      at(37.7517, -122.4463),
      TWIN_PEAKS,
    ],
  },
  {
    mode: "drive",
    points: [
      TWIN_PEAKS,
      at(37.7519, -122.4464),
      at(37.7504, -122.4467),
      at(37.7492, -122.4448),
      at(37.7467, -122.4443),
      at(37.7486, -122.4414),
      at(37.7494, -122.4249),
      at(37.755, -122.4254),
      HOME,
    ],
    // The way back sits back, so the day reads first.
    opacity: 0.5,
  },
];

/** The drive from Ocean Beach up to Twin Peaks: 15:40 to 16:00, 9.5 km. */
export const PEAKS_DRIVE = JOURNEYS[4].points;

/** Every point of the day, to fit a map to the whole day. */
export const DAY_POINTS = JOURNEYS.flatMap((journey) => journey.points);

/** Stays sit back at reduced opacity so the movement reads first. */
export const STAY_OPACITY = 0.32;

export type OpenAQMeta = {
  name: string;
  website: string;
  page: number;
  limit: number;
  found: number | string;
};

export type OpenAQNamedEntity = {
  id: number;
  name: string;
};

export type OpenAQCountry = {
  id: number;
  code?: string;
  name: string;
};

export type OpenAQOwner = {
  id: number;
  name: string;
};

export type OpenAQProvider = {
  id: number;
  name: string;
};

export type OpenAQCoordinates = {
  latitude: number;
  longitude: number;
};

export type OpenAQDateTime = {
  utc: string;
  local: string;
};

export type OpenAQInstrument = {
  id: number;
  name: string;
};

export type OpenAQParameter = {
  id: number;
  name: string;
  units?: string;
  displayName?: string;
};

export type OpenAQSensor = {
  id: number;
  name: string;
  parameter?: OpenAQParameter;
};

export type OpenAQLicense = {
  id?: number;
  name?: string;
  attribution?: string | null;
  dateFrom?: string | null;
  dateTo?: string | null;
};

export type OpenAQLocation = {
  id: number;
  name: string;
  locality: string | null;
  timezone: string;
  country: OpenAQCountry;
  owner: OpenAQOwner;
  provider: OpenAQProvider;
  isMobile: boolean;
  isMonitor: boolean;
  instruments: OpenAQInstrument[];
  sensors: OpenAQSensor[];
  coordinates: OpenAQCoordinates;
  licenses: OpenAQLicense[] | null;
  bounds: number[];
  distance: number | null;
  datetimeFirst: OpenAQDateTime | null;
  datetimeLast: OpenAQDateTime | null;
};

export type FetchLocationsResponse = {
  meta: OpenAQMeta;
  results: OpenAQLocation[];
};


export type OpenAQLatestMeasurement = {
  datetime: OpenAQDateTime;
  value: number;
  coordinates: OpenAQCoordinates;
  sensorsId: number;
  locationsId: number;
};

export type FetchLocationLatestResponse = {
  meta: OpenAQMeta;
  results: OpenAQLatestMeasurement[];
};
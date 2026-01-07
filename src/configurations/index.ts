interface Configurations {
  [key: string]:
    | React.MutableRefObject<unknown>
    | string
    | number
    | boolean
    | object;
  title: {
    default: string;
  };
}

export const configurations: Configurations = {
  title: {
    default: "Power Jet" as const as string,
  },
};

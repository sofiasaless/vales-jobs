const timeZone = "America/Sao_Paulo";

export const getTodayNumber = () => {
  const today = Number(
    new Intl.DateTimeFormat("pt-BR", {
      timeZone: "America/Sao_Paulo",
      day: "2-digit",
    }).format(new Date()),
  );
  return today;
};

export const getTodayDate = () => {
  const now = new Date();
  const localizedString = now.toLocaleString("en-US", { timeZone });

  return new Date(localizedString);
};

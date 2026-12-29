const YEAR = 2024;
const TOTAL_OCCURRENCES = 1683;
const STATE_POPULATION = 16054524;

const numberFormat = new Intl.NumberFormat('pt-BR');
const percentFormat = new Intl.NumberFormat('pt-BR', {
  style: 'percent',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export const statistics = {
  year: YEAR,
  totalOccurrences: numberFormat.format(TOTAL_OCCURRENCES),
  statePopulation: numberFormat.format(STATE_POPULATION),
  occurrencesPerInhabitant: percentFormat.format(
    TOTAL_OCCURRENCES / STATE_POPULATION
  ),
};

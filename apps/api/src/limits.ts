import { GraphQLError, Kind, type ValidationRule, type SelectionSetNode } from 'graphql';

const lists = new Set([
  'budgetCities',
  'rates',
  'items',
  'points',
  'days',
  'months',
  'countries',
  'cities',
  'dishes',
  'search',
  'attractions',
  'images',
  'insights',
  'budgets',
  'climates',
  'bestVisitMonths',
  'cityBudget',
  'cityClimate',
]);

// Charge each fragment use and stop expansion as soon as a limit is crossed.
export const limits: ValidationRule = (ctx) => ({
  OperationDefinition(op) {
    let cost = 0;
    let rootFields = 0;
    let tooDeep = false;
    function check(set: SelectionSetNode, depth: number, weight: number) {
      if (depth > 8) {
        tooDeep = true;
        return;
      }
      for (const node of set.selections) {
        if (depth === 1 && node.kind === Kind.FIELD && ++rootFields > 16) cost = 501;
        cost += weight;
        if (cost > 500 || tooDeep) return;
        if (node.kind === Kind.FRAGMENT_SPREAD) {
          const fragment = ctx.getFragment(node.name.value);
          if (fragment) check(fragment.selectionSet, depth, weight);
        } else if (node.selectionSet) {
          const field = node.kind === Kind.FIELD;
          const list = field && lists.has(node.name.value);
          check(node.selectionSet, depth + Number(field), list ? weight * 4 : weight);
        }
      }
    }
    check(op.selectionSet, 1, 1);
    if (cost > 500 || tooDeep)
      ctx.reportError(
        new GraphQLError('Operation exceeds query limits', { extensions: { code: 'QUERY_LIMIT' } }),
      );
  },
});

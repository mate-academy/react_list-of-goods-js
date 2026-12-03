import { useState } from 'react';
import cn from 'classnames';

import 'bulma/css/bulma.css';
import './App.scss';

export const goodsFromServer = [
  'Dumplings',
  'Carrot',
  'Eggs',
  'Ice cream',
  'Apple',
  'Bread',
  'Fish',
  'Honey',
  'Jam',
  'Garlic',
];

const SORT_BY_ALPHA = 'alphabetically';
const SORT_BY_LENGTH = 'length';

function getPreparedGoods(goods, { sortType, sortDirectionReversed = false }) {
  const preparedGoods = [...goods];

  if (sortType) {
    preparedGoods.sort((goodA, goodB) => {
      switch (sortType) {
        case SORT_BY_ALPHA:
          return goodA.localeCompare(goodB);

        case SORT_BY_LENGTH:
          return goodA[SORT_BY_LENGTH] - goodB[SORT_BY_LENGTH];
        default:
          return 0;
      }
    });
  }

  if (sortDirectionReversed) {
    return preparedGoods.reverse();
  }

  return preparedGoods;
}

export const App = () => {
  const [sortType, setSortType] = useState('');
  const [sortDirectionReversed, setSortDirectionReversed] = useState(false);

  const visibleGoods = getPreparedGoods(goodsFromServer, {
    sortType,
    sortDirectionReversed,
  });

  return (
    <div className="section content">
      <div className="buttons">
        <button
          type="button"
          className={`${cn({ 'is-light': sortType !== SORT_BY_ALPHA })} button is-info`}
          onClick={() => {
            setSortType(SORT_BY_ALPHA);
          }}
        >
          Sort alphabetically
        </button>

        <button
          type="button"
          className={`${cn({
            'is-light': sortType !== SORT_BY_LENGTH,
          })} button is-success`}
          onClick={() => {
            setSortType(SORT_BY_LENGTH);
          }}
        >
          Sort by length
        </button>

        <button
          type="button"
          className={`${cn({ 'is-light': !sortDirectionReversed })} button is-warning`}
          onClick={() => {
            setSortType(sortType);
            setSortDirectionReversed(!sortDirectionReversed);
          }}
        >
          Reverse
        </button>

        {(sortType || sortDirectionReversed) && (
          <button
            type="button"
            className="button is-danger is-light"
            onClick={() => {
              setSortType('');
              setSortDirectionReversed(false);
            }}
          >
            Reset
          </button>
        )}
      </div>

      <ul>
        {visibleGoods.map(good => (
          <li key={good} data-cy="Good">
            {good}
          </li>
        ))}
      </ul>
    </div>
  );
};

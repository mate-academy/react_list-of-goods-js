/* eslint-disable max-len */
import 'bulma/css/bulma.css';
import './App.scss';

import { useState } from 'react';
import cn from 'classnames';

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

const SORT_BY_ALPHABET = 'alphabet';
const SORT_BY_LENGTH = 'length';

function prepareData(data, sortState, isReversed) {
  const preparedData = [...data];

  if (sortState) {
    preparedData.sort((data1, data2) => {
      switch (sortState) {
        case SORT_BY_ALPHABET:
          return data1.localeCompare(data2);

        case SORT_BY_LENGTH:
          return data1.length - data2.length;

        default:
          return 0;
      }
    });
  }

  if (isReversed) {
    preparedData.reverse();
  }

  return preparedData;
}

export const App = () => {
  const [sortState, setSortState] = useState('');
  const [reverseState, setReverseState] = useState(false);

  const currentVisibleGoods = prepareData(
    goodsFromServer,
    sortState,
    reverseState,
  );

  return (
    <div className="section content">
      <div className="buttons">
        <button
          onClick={() => setSortState(SORT_BY_ALPHABET)}
          type="button"
          className={cn('button is-info', {
            'is-light': sortState !== SORT_BY_ALPHABET,
          })}
        >
          Sort alphabetically
        </button>

        <button
          onClick={() => setSortState(SORT_BY_LENGTH)}
          type="button"
          className={cn('button is-info', {
            'is-light': sortState !== SORT_BY_LENGTH,
          })}
        >
          Sort by length
        </button>

        <button
          onClick={() =>
            reverseState ? setReverseState(false) : setReverseState(true)
          }
          type="button"
          className={cn('button is-warning', {
            'is-light': !reverseState,
          })}
        >
          Reverse
        </button>

        {(sortState !== '' || reverseState) && (
          <button
            onClick={() => {
              setSortState('');
              setReverseState(false);
            }}
            type="button"
            className={cn('button is-danger', {
              'is-light': sortState !== '' || reverseState,
            })}
          >
            Reset
          </button>
        )}
      </div>

      <ul>
        {currentVisibleGoods.map(good => (
          <li key={good} data-cy="Good">
            {good}
          </li>
        ))}
      </ul>
    </div>
  );
};

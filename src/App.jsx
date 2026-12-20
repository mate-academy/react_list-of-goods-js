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

export const App = () => {
  const visibleGoods = [...goodsFromServer];

  const [sortState, setSortState] = useState(false);
  const [isRevers, setIsRevers] = useState(false);

  if (sortState === 'alfabet') {
    visibleGoods.sort((a, b) => a.localeCompare(b));
  }

  if (sortState === 'length') {
    visibleGoods.sort((a, b) => a.length - b.length);
  }

  if (isRevers) {
    visibleGoods.reverse();
  }

  return (
    <div className="section content">
      <div className="buttons">
        <button
          type="button"
          className={cn('button', 'is-info', {
            'is-light': sortState !== 'alfabet',
          })}
          onClick={() => {
            setSortState('alfabet');
          }}
        >
          Sort alphabetically
        </button>

        <button
          type="button"
          className={cn('button', 'is-success', {
            'is-light': sortState !== 'length',
          })}
          onClick={() => setSortState('length')}
        >
          Sort by length
        </button>

        <button
          type="button"
          className={cn('button', 'is-warning', {
            'is-light': !isRevers,
          })}
          onClick={() => setIsRevers(!isRevers)}
        >
          Reverse
        </button>
        {(sortState || isRevers) && (
          <button
            type="button"
            className="button is-danger is-light"
            onClick={() => {
              setIsRevers(false);
              setSortState(false);
            }}
          >
            Reset
          </button>
        )}
      </div>

      <ul>
        {visibleGoods.map(good => (
          <li data-cy="Good" key={good}>
            {good}
          </li>
        ))}
      </ul>
    </div>
  );
};

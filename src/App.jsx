import 'bulma/css/bulma.css';
import './App.scss';
import cn from 'classnames';
import { useState } from 'react';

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

const SORT_FIELD_LENGTH = 'length';
const SORT_FIELD_APLPHABET = 'name';

function getPreparedGoods(goods, { sortField, reversed }) {
  const preparedGoods = [...goods];

  if (sortField === SORT_FIELD_LENGTH) {
    preparedGoods.sort((good1, good2) => good1.length - good2.length);
  }

  if (sortField === SORT_FIELD_APLPHABET) {
    preparedGoods.sort((good1, good2) => good1.localeCompare(good2));
  }

  if (reversed === true) {
    preparedGoods.reverse();
  }

  return preparedGoods;
}

export const App = () => {
  const [reversed, setReversed] = useState(false);
  const [sortField, setSortField] = useState('');
  const visibleGoods = getPreparedGoods(goodsFromServer, {
    sortField,
    reversed,
  });

  return (
    <div className="section content">
      <div className="buttons">
        <button
          type="button"
          className={`${cn('button is-info', { 'is-light': sortField !== SORT_FIELD_APLPHABET })}`}
          onClick={() => {
            setSortField(SORT_FIELD_APLPHABET);
          }}
        >
          Sort alphabetically
        </button>

        <button
          type="button"
          className={cn('button is-success', {
            'is-light': sortField !== SORT_FIELD_LENGTH,
          })}
          onClick={() => {
            setSortField(SORT_FIELD_LENGTH);
          }}
        >
          Sort by length
        </button>

        <button
          type="button"
          className={`${cn('button is-warning', { 'is-light': reversed !== true })}`}
          onClick={() => {
            setReversed(previousValue => !previousValue);
          }}
        >
          Reverse
        </button>

        {!goodsFromServer.every(
          (value, index) => value === visibleGoods[index],
        ) && (
          <button
            type="button"
            className="button is-danger is-light"
            onClick={() => {
              setReversed(false);
              setSortField('');
            }}
          >
            Reset
          </button>
        )}
      </div>

      <ul>
        {visibleGoods.map(good => (
          <li data-cy="Good" key={goodsFromServer.indexOf(good)}>
            {good}
          </li>
        ))}
      </ul>
    </div>
  );
};

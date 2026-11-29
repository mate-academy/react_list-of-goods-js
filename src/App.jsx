import 'bulma/css/bulma.css';
import './App.scss';
import classNames from 'classnames';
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

export const App = () => {
  const [goods, setGoods] = useState('');
  const [goodsReverse, setGoodsReverse] = useState(false);
  const visibleGoods = [...goodsFromServer];

  function sortAlphabet(array) {
    return array.sort((a, b) => a.localeCompare(b));
  }

  function sortLength(array) {
    return array.sort((a, b) => a.length - b.length);
  }

  function reset() {
    setGoods('');
    setGoodsReverse(false);
  }

  switch (goods) {
    case 'alphabet':
      sortAlphabet(visibleGoods);
      break;
    case 'length':
      sortLength(visibleGoods);
      break;
    default:
      break;
  }

  if (goodsReverse) {
    visibleGoods.reverse();
  }

  return (
    <div className="section content">
      <div className="buttons">
        <button
          type="button"
          className={classNames(`button is-info`, {
            'is-light': goods !== 'alphabet',
          })}
          onClick={() => setGoods('alphabet')}
        >
          Sort alphabetically
        </button>

        <button
          type="button"
          className={classNames(`button is-success`, {
            'is-light': goods !== 'length',
          })}
          onClick={() => setGoods('length')}
        >
          Sort by length
        </button>

        <button
          type="button"
          className={classNames('button is-warning', {
            'is-light': !goodsReverse,
          })}
          onClick={() => setGoodsReverse(!goodsReverse)}
        >
          Reverse
        </button>

        {(goods || goodsReverse) && (
          <button
            type="button"
            className="button is-danger is-light"
            onClick={() => reset()}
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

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

export const App = () => {
  const [sortField, setSortField] = useState('');
  const [reversed, setReversed] = useState(false);
  let visibleGoods = [...goodsFromServer];
  if (sortField ==='alphabetically') {
    visibleGoods.sort((good1,good2) =>good1.localeCompare(good2));
  }
  if (sortField ==='length') {
    visibleGoods.sort((good1, good2) => good1.length-good2.length);
  }
  if (reversed) {
    visibleGoods.reverse();
  }

return (
  <div className="section content">
    <div className="buttons">
      <button
        onClick={()=>setSortField('alphabetically')}
        type="button"
        className={cn('button','is-info', {'is-light': sortField!=='alphabetically'})}>
        Sort alphabetically
      </button>

      <button
        onClick={() => setSortField('length')}
        type="button"
        className={cn('button', 'is-success', { 'is-light': sortField !== 'length' })}>
        Sort by length
      </button>

      <button
        onClick={() => setReversed(!reversed)}
        type="button"
        className={cn('button', 'is-warning', { 'is-light': !reversed })}>
        Reverse
      </button>

      {(sortField !== '' || reversed) && (
        <button
          onClick={() => {
            setSortField('');
            setReversed(false);
          }}
          type="button"
          className={cn('button', 'is-danger')}
        >
          Reset
        </button>
      )}
    </div>

    <ul>
      {
        visibleGoods.map(good => (
          <li data-cy="Good" key={good}>{good}</li>
        ))
      }
    </ul>
  </div >
  );
};

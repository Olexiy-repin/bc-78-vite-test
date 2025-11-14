import {
  saveToLocalStorage,
  loadFromLocalStorage,
} from './local-storage-api.js';
import localStorageApi from './local-storage-api.js';

const refs = {
  readBtn: document.querySelector('.js-read-ls-btn'),
};

const product = {
  title: 'Apples',
  price: 100,
  quantity: 2,
};

saveToLocalStorage('product-info', product);

const onReadBtnClick = event => {
  const productFromLS = loadFromLocalStorage('product-info');

  if (productFromLS === null) {
    return;
  }

  console.log(productFromLS);
};

refs.readBtn.addEventListener('click', onReadBtnClick);

import { IProduct } from '../../../types/index';

class Products {
  render(data: IProduct[]) {
    const fragment = document.createDocumentFragment();
    const productCardTemp = document.querySelector('#productCardTemp') as HTMLTemplateElement;

    data.forEach((item) => {
      const productClone = productCardTemp.content.cloneNode(true) as DocumentFragment;

      const productCloneImage = productClone.querySelector('.card__image img') as HTMLImageElement;
      const productCloneTitle = productClone.querySelector('.card__title') as HTMLHeadingElement;

      productCloneImage.src = item.urlToImage;
      productCloneImage.alt = item.name;
      productCloneTitle.textContent = item.name;

      const productCloneQuantity = productClone.querySelector('.characteristics__quantity') as HTMLLIElement;
      const productCloneYear = productClone.querySelector('.characteristics__year') as HTMLLIElement;
      const productCloneManufacturer = productClone.querySelector('.characteristics__manufacturer') as HTMLLIElement;
      const productCloneColor = productClone.querySelector('.characteristics__color') as HTMLLIElement;
      const productCloneCamerasNum = productClone.querySelector('.characteristics__camerasNum') as HTMLLIElement;
      const productClonePopular = productClone.querySelector('.characteristics__popular') as HTMLLIElement;

      productCloneQuantity.textContent = `Quantity: ${item.quantity}`;
      productCloneYear.textContent = `Release year: ${item.releaseYear}`;
      productCloneManufacturer.textContent = `Manufacturer: ${item.manufacturer}`;
      productCloneColor.textContent = `Color: ${item.color}`;
      productCloneCamerasNum.textContent = `Number of cameras: ${item.camerasNum}`;
      productClonePopular.textContent = `Popular: ${item.popular ? 'yes' : 'no'}`;

      fragment.append(productClone);
    });

    const productsEl = document.querySelector('#products') as HTMLDivElement;

    productsEl.innerHTML = '';
    productsEl.appendChild(fragment);
  }
}

export default Products;

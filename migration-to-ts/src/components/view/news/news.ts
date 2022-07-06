import './news.css';
import { INews } from '../../../types/index';

class News {
    draw(data: INews[]) {
        const news = data.length >= 10 ? data.filter((_item, idx) => idx < 10) : data;

        const fragment = document.createDocumentFragment();
        const newsItemTemp = document.querySelector('#newsItemTemp') as HTMLTemplateElement;

        news.forEach((item, idx) => {
            const newsClone = newsItemTemp.content.cloneNode(true) as DocumentFragment;

            if (idx % 2) newsClone.querySelector('.news__item')?.classList.add('alt');

            const newsClonePhoto = newsClone.querySelector('.news__meta-photo') as HTMLElement;
            const newsCloneAuthor = newsClone.querySelector('.news__meta-author') as HTMLElement;
            const newsCloneDate = newsClone.querySelector('.news__meta-date') as HTMLElement;

            newsClonePhoto.style.backgroundImage = `url(${item.urlToImage || 'img/news_placeholder.jpg'})`;
            newsCloneAuthor.textContent = item.author || item.source.name;
            newsCloneDate.textContent = item.publishedAt.slice(0, 10).split('-').reverse().join('-');

            const newsCloneTitle = newsClone.querySelector('.news__description-title') as HTMLElement;
            const newsCloneSource = newsClone.querySelector('.news__description-source') as HTMLElement;
            const newsCloneContent = newsClone.querySelector('.news__description-content') as HTMLElement;
            const newsCloneReadMore = newsClone.querySelector('.news__read-more a') as HTMLElement;

            newsCloneTitle.textContent = item.title;
            newsCloneSource.textContent = item.source.name;
            newsCloneContent.textContent = item.description;
            newsCloneReadMore.setAttribute('href', item.url);

            fragment.append(newsClone);
        });

        const newEl = document.querySelector('.news') as HTMLDivElement;

        newEl.innerHTML = '';
        newEl.appendChild(fragment);
    }
}

export default News;

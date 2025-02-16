import articles from './fr/articles.json';
import common from './fr/common.json';
import deals from './fr/deals.json';
import download from './fr/download.json';
import esrb from './fr/esrb.json';
import gameDetails from './fr/gameDetails.json';
import genres from './fr/genres.json';
import requestsPage from './fr/requestsPage.json';
import requirements from './fr/requirements.json';
import searchPage from './fr/searchPage.json';
import tags from './fr/tags.json';
import user from './fr/user.json';

const resources = {
  articles,
  common,
  deals,
  download,
  esrb,
  gameDetails,
  genres,
  requestsPage,
  requirements,
  searchPage,
  tags,
  user
} as const;

export default resources;

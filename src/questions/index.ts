import {fundamental} from './fundamental';import {medio} from './medio';import {graduacao} from './graduacao';
import {fundamentalEvidencias} from './fundamental-evidencias';import {medioEvidencias} from './medio-evidencias';import {graduacaoEvidencias} from './graduacao-evidencias';
import {ibamaQuestions} from './ibama';
import {revise} from './revision';
import {expansion} from './expansion';
export const questions=[...ibamaQuestions,...fundamental,...medio,...graduacao,...fundamentalEvidencias,...medioEvidencias,...graduacaoEvidencias].map(revise).concat(expansion);
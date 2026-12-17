// CodeMirror's own phrase identifiers (including its $ substitution marker).
const keys = ['Find','Replace','next','previous','all','match case','regexp','by word','replace','replace all','close','current match','on line','replaced match on line $','replaced $ matches','Go to line','go'];
const phrases = {
  'pt-BR':['Localizar','Substituir','Próxima','Anterior','Todas','Diferenciar maiúsculas e minúsculas','Expressão regular','Palavra inteira','Substituir','Substituir tudo','Fechar','Ocorrência atual','na linha','Ocorrência substituída na linha $','Ocorrências substituídas: $','Ir para a linha','Ir'],
  it:['Trova','Sostituisci','Successiva','Precedente','Tutte','Distingui maiuscole e minuscole','Espressione regolare','Parola intera','Sostituisci','Sostituisci tutto','Chiudi','Occorrenza corrente','alla riga','Occorrenza sostituita alla riga $','Occorrenze sostituite: $','Vai alla riga','Vai'],
  ru:['Найти','Заменить','Далее','Назад','Все','Учитывать регистр','Регулярное выражение','Слово целиком','Заменить','Заменить всё','Закрыть','Текущее совпадение','в строке','Заменено совпадение в строке $','Заменено совпадений: $','Перейти к строке','Перейти'],
  ja:['検索','置換','次へ','前へ','すべて','大文字と小文字を区別','正規表現','単語単位','置換','すべて置換','閉じる','現在の一致','行','$ 行目の一致を置換しました','$ 件を置換しました','指定行へ移動','移動'],
  ko:['찾기','바꾸기','다음','이전','모두','대소문자 구분','정규식','단어 단위','바꾸기','모두 바꾸기','닫기','현재 일치 항목','줄','$번째 줄의 일치 항목을 바꿈','$개 항목을 바꿈','줄로 이동','이동'],
  es:['Buscar','Reemplazar','Siguiente','Anterior','Todo','Distinguir mayúsculas','Expresión regular','Palabra completa','Reemplazar','Reemplazar todo','Cerrar','Coincidencia actual','en la línea','Coincidencia reemplazada en la línea $','$ coincidencias reemplazadas','Ir a la línea','Ir'],
  fr:['Rechercher','Remplacer','Suivant','Précédent','Tout','Respecter la casse','Expression régulière','Mot entier','Remplacer','Tout remplacer','Fermer','Occurrence actuelle','à la ligne','Occurrence remplacée à la ligne $','$ occurrences remplacées','Aller à la ligne','Aller'],
  de:['Suchen','Ersetzen','Weiter','Zurück','Alle','Groß-/Kleinschreibung','Regulärer Ausdruck','Ganzes Wort','Ersetzen','Alle ersetzen','Schließen','Aktueller Treffer','in Zeile','Treffer in Zeile $ ersetzt','$ Treffer ersetzt','Gehe zu Zeile','Los'],
};
export const editorSearchPhrases = Object.fromEntries(Object.entries(phrases).map(([locale,items])=>[locale,Object.fromEntries(keys.map((key,i)=>[key,items[i]]))]));

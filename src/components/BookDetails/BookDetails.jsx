import { useState } from "react";
import { getYear } from "../../utils/getYear.js";
import "./BookDetails.css";

function BookDetails({ book }) {
  const [failedCover, setFailedCover] = useState(null);

  if (!book) {
    return <p className="details-hint">Selecione um livro para visualizar os detalhes.</p>;
  }

  const hasCover = Boolean(book.cover) && failedCover !== book.cover;

  return (
    <article className="book-card">
      <div className="book-cover-wrapper">
        {hasCover ? (
          <img
            className="book-cover"
            src={book.cover}
            alt={`Capa do livro ${book.title}`}
            onError={() => setFailedCover(book.cover)}
          />
        ) : (
          <div className="book-cover-placeholder">Capa indisponível</div>
        )}
      </div>

      <div className="book-info">
        <h3>{book.title}</h3>
        <p>
          <strong>Ano de publicação:</strong> {getYear(book.releaseDate)}
        </p>
        <p className="book-description">
          {book.description || "Descrição não disponível."}
        </p>
        <p>
          <strong>Número de páginas:</strong>{" "}
          {book.pages ?? "Não informado"}
        </p>
      </div>
    </article>
  );
}

export default BookDetails;

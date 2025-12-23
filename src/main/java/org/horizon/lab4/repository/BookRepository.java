package org.horizon.lab4.repository;

import org.horizon.lab4.model.Book;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.transaction.annotation.Transactional;

public interface BookRepository extends JpaRepository<Book, Long> {

    boolean existsByTitle(String title);
    void deleteByIsbn(String isbn);
    boolean existsByIsbn(String isbn);
    int countByCategory(String category);

    @Modifying
    @Transactional
    @Query("UPDATE Book b SET b.price = :newPrice WHERE b.id = :bookId")
    int updatePriceById(@Param("bookId") Long id, @Param("newPrice") double price);


}

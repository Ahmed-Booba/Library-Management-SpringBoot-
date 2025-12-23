package org.horizon.lab4.controller;


import org.horizon.lab4.dto.BookResponse;
import org.horizon.lab4.dto.CreateBookRequest;
import org.horizon.lab4.dto.UpdateBookRequest;
import org.horizon.lab4.model.Book;
import org.horizon.lab4.service.BookService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/books")
public class BookController {

    private final BookService bookService;

    // FIXED — Spring now injects BookService correctly
    public BookController(BookService bookService) {
        this.bookService = bookService;
    }

    @PostMapping("/saveBook")
    public void saveBook(@RequestBody CreateBookRequest book) {
        bookService.saveBook(book);
    }

    @GetMapping("/inventory")
    public int inventory(@RequestParam String category) {
        return bookService.inventory(category);
    }

    // FIXED — only ONE request body JSON object
    @PutMapping("/updateBook")
    public void updateBook(@RequestBody UpdateBookRequest req) {
        bookService.updatePrice(Long.parseLong(req.getId()), req.getPrice());
    }

    @DeleteMapping("/deleteBook/{isbn}")
    public void deleteBook(@PathVariable String isbn) {
        bookService.deleteBook(isbn);
    }

    @GetMapping("/getAll")
    public List<BookResponse> getAllBooks() {
        return bookService.getAllBooks();
    }

    @GetMapping("/books")
    public List<BookResponse> getAllBooksLegacy() {
        return bookService.getAllBooks();
    }
}

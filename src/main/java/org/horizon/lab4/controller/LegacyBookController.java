package org.horizon.lab4.controller;


import org.horizon.lab4.dto.BookResponse;
import org.horizon.lab4.service.BookService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;

@RestController
public class LegacyBookController {
    private final BookService bookService;

    public LegacyBookController(BookService bookService) {
        this.bookService = bookService;
    }

    @GetMapping("/books")
    public List<BookResponse> getAllBooks() {
        return bookService.getAllBooks();
    }
}

package org.horizon.lab4.controller;

import org.horizon.lab4.dto.CreateAuthorRequest;
import org.horizon.lab4.model.Author;
import org.horizon.lab4.service.AuthorService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/author")
public class AuthorController {
    private AuthorService authorService;

    public AuthorController(AuthorService authorService) {
        this.authorService = authorService;
    }

    @PostMapping("/saveAuthor")
    public Author saveAuthor(@RequestBody CreateAuthorRequest authorRequest) {
        Author author = new Author();
        author.setName(authorRequest.getName());
        author.setEmail(authorRequest.getEmail());
        Author savedAuthor = authorService.saveAuthor(author);
        return savedAuthor;

    }

    @org.springframework.web.bind.annotation.GetMapping("/getAll")
    public java.util.List<Author> getAllAuthors() {
        return authorService.getAllAuthors();
    }
}

package org.horizon.lab4.service;

import org.horizon.lab4.model.Author;
import org.horizon.lab4.repository.AuthorRepository;
import org.springframework.stereotype.Service;

@Service
public class AuthorService {

    private final AuthorRepository authorRepository;

    public AuthorService(AuthorRepository authorRepository) {
        // FIXED: Added 'this.' to correctly assign the field
        this.authorRepository = authorRepository;
    }

    public Author findAuthorByName(String name) {
        return authorRepository.findByName(name);
    }

    public Author saveAuthor(Author author) {
        return authorRepository.save(author);
    }

    public java.util.List<Author> getAllAuthors() {
        return authorRepository.findAll();
    }

}

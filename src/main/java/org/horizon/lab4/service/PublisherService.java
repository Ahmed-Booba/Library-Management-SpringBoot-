package org.horizon.lab4.service;

import org.horizon.lab4.model.Publisher;
import org.horizon.lab4.repository.PublisherRepository;
import org.springframework.stereotype.Service;

@Service
public class PublisherService {
    PublisherRepository publisherRepository;

    public PublisherService(PublisherRepository publisherRepository) {
        this.publisherRepository = publisherRepository;
    }

    public void createPublisher(Publisher publisher) {
        publisherRepository.save(publisher);
    }

    public java.util.List<Publisher> getAllPublishers() {
        return publisherRepository.findAll();
    }

}

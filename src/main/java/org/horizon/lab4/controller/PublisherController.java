package org.horizon.lab4.controller;

import org.horizon.lab4.dto.CreatePublisherRequest;
import org.horizon.lab4.model.Publisher;
import org.horizon.lab4.service.PublisherService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("api/publisher")
public class PublisherController {
    PublisherService publisherService;

    public PublisherController(PublisherService publisherService) {
        this.publisherService = publisherService;
    }

    @PostMapping("/savePublisher")
    public void savePublisher(@RequestBody CreatePublisherRequest publisherRequest) {

        Publisher publisher = new Publisher();
        publisher.setAddress(publisherRequest.getAddress());
        publisher.setName(publisherRequest.getName());

        publisherService.createPublisher(publisher);

    }

    @org.springframework.web.bind.annotation.GetMapping("/getAll")
    public java.util.List<Publisher> getAllPublishers() {
        return publisherService.getAllPublishers();
    }
}

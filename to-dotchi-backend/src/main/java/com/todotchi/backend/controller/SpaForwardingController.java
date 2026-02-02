package com.todotchi.backend.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
public class SpaForwardingController {

    // necessary to be able to refresh browser and navigate pages
    @RequestMapping(value = "/{[path:[^\\.]*}")
    public String redirect() {
        // forwarding to index.html
        return "forward:/index.html";
    }
}


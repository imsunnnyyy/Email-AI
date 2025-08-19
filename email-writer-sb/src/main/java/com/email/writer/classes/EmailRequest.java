package com.email.writer.classes;

import lombok.Data;

@Data
public class EmailRequest {
    private String emailContent;
    private String tone;
}

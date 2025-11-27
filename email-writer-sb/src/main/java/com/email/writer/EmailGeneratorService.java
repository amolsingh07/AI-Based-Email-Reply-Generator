package com.email.writer;

import com.email.writer.app.EmailRequest;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.Map;

@Service
public class EmailGeneratorService {
    private final WebClient webClient;

    @Value("${gemini.api.url}")
    private String geminiApiURL;

    @Value("${gemini.api.key}")
    private String geminiApiKey;

    public EmailGeneratorService(WebClient.Builder webClientBuilder){
        this.webClient = webClientBuilder.build();
    }

    public String generateEmailReply(EmailRequest request){
        String prompt = buildPrompt(request);

        Map<String, Object> body = Map.of(
                "contents", new Object[]{
                        Map.of("parts", new Object[]{
                                Map.of("text", prompt)
                        })
                }
        );

        String response = webClient.post()
                .uri(geminiApiURL + "?key=" + geminiApiKey)
                .header("Content-Type", "application/json")
                .bodyValue(body)
                .retrieve()
                .bodyToMono(String.class)
                .block();

        return extractResponse(response);
    }

    private String extractResponse(String response){
        try {
            ObjectMapper mapper = new ObjectMapper();
            return mapper.readTree(response)
                    .path("candidates")
                    .get(0)
                    .path("content")
                    .path("parts")
                    .get(0)
                    .path("text")
                    .asText();
        } catch (Exception e){
            return "Error: " + e.getMessage();
        }
    }

    private String buildPrompt(EmailRequest r){
        StringBuilder sb = new StringBuilder();
        sb.append("Generate a professional reply. Do not include a subject. ");

        if(r.getTone() != null && !r.getTone().isEmpty()){
            sb.append("Use a ").append(r.getTone()).append(" tone. ");
        }

        sb.append("\nOriginal email:\n").append(r.getEmailContent());
        return sb.toString();
    }
}

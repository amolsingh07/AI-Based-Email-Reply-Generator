////package com.email.writer.app;
////
////import com.email.writer.EmailGeneratorService;
////import lombok.AllArgsConstructor;
////import org.springframework.http.ResponseEntity;
////import org.springframework.web.bind.annotation.*;
////
////@RequestMapping("/api/email")
////@AllArgsConstructor
////@RestController
////@CrossOrigin(origins = "*")
////public class EmailGeneratorController {
////
////    private final EmailGeneratorService emailGeneratorService;
////
////    @PostMapping("/generate")
////    public ResponseEntity<String> generateEmail(@RequestBody EmailRequest emailRequest){
////        String response = emailGeneratorService.generateEmailReply(emailRequest);
////       return  ResponseEntity.ok(response);
////    }
////}
//
//
//
//
////package com.email.writer.app;
////
////import com.email.writer.EmailGeneratorService;
////import org.springframework.http.ResponseEntity;
////import org.springframework.web.bind.annotation.*;
////
////@RestController
////@RequestMapping("/api/email")
////@CrossOrigin(origins = "*")
////public class EmailGeneratorController {
////
////    private final EmailGeneratorService emailService;
////
////    public EmailGeneratorController(EmailGeneratorService emailService) {
////        this.emailService = emailService;
////    }
////
////    @PostMapping("/generate")
////    public ResponseEntity<String> generateEmail(@RequestBody EmailRequest emailRequest){
////        String response = emailService.generateEmailReply(emailRequest);
////        return ResponseEntity.ok(response);
////    }
////}
//
//package com.email.writer.app;
//
//import com.email.writer.EmailGeneratorService;
//import org.springframework.http.ResponseEntity;
//import org.springframework.web.bind.annotation.*;
//
//@RestController
//@RequestMapping("/api/email")
//@CrossOrigin(origins = "*")
//public class EmailGeneratorController {
//
//    private final EmailGeneratorService emailService;
//
//    public EmailGeneratorController(EmailGeneratorService emailService) {
//        this.emailService = emailService;
//    }
//
//    // -------------------------------
//    // MAIN ENDPOINT
//    // -------------------------------
//    @PostMapping("/generate")
//    public ResponseEntity<String> generateEmail(@RequestBody EmailRequest emailRequest){
//
//        // 1️⃣ Generate the base reply (from your service)
//        String reply = emailService.generateEmailReply(emailRequest);
//
//        // 2️⃣ Apply tone logic (optional)
//        String tone = emailRequest.getTone();
//        if (tone != null) {
//            switch (tone.toLowerCase()) {
//                case "friendly":
//                    reply = "Hey there! 😊\n\n" + reply + "\nLet me know if you need anything!";
//                    break;
//                case "casual":
//                    reply = "Hi,\n\n" + reply + "\nCheers!";
//                    break;
//                case "professional":
//                    reply = "Hello,\n\n" + reply + "\nRegards,\nYour Assistant";
//                    break;
//            }
//        }
//
//        // 3️⃣ Add emojis (if selected)
//        if (emailRequest.isIncludeEmojis()) {
//            reply = applyEmojis(reply, tone);
//        }
//
//        // Return final result
//        return ResponseEntity.ok(reply);
//    }
//
//
//    // -------------------------------
//    // ACCURACY ENDPOINT
//    // -------------------------------
//    @PostMapping("/accuracy")
//    public ResponseEntity<Integer> calculateAccuracy(@RequestBody AccuracyRequest req) {
//        int accuracy = computeAccuracy(req.getPreviousReply(), req.getNewReply());
//        return ResponseEntity.ok(accuracy);
//    }
//
//
//    // -------------------------------
//    // UTILITY : Add emojis
//    // -------------------------------
//    private String applyEmojis(String text, String tone) {
//        if (tone == null) return text;
//        switch (tone.toLowerCase()) {
//            case "friendly":
//                return text + "\n\n😊✨👍";
//            case "casual":
//                return text + "\n\n🙂👌";
//            case "professional":
//                return text + "\n\n📌🔍";
//            default:
//                return text;
//        }
//    }
//
//
//    // -------------------------------
//    // UTILITY : Accuracy %
//    // -------------------------------
//    private int computeAccuracy(String prev, String next) {
//
//        if (prev == null || prev.isEmpty()) return 100;
//        if (next == null || next.isEmpty()) return 0;
//
//        int matches = 0;
//        int length = Math.min(prev.length(), next.length());
//
//        for (int i = 0; i < length; i++) {
//            if (prev.charAt(i) == next.charAt(i)) matches++;
//        }
//
//        return (int) Math.round((matches * 100.0) / length);
//    }
//}
//


package com.email.writer.app;

import com.email.writer.EmailGeneratorService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/email")
@CrossOrigin(origins = "*")
public class EmailGeneratorController {

    private final EmailGeneratorService emailService;

    public EmailGeneratorController(EmailGeneratorService emailService) {
        this.emailService = emailService;
    }

    // -------------------------------
    // MAIN ENDPOINT
    // -------------------------------
    @PostMapping("/generate")
    public ResponseEntity<String> generateEmail(@RequestBody EmailRequest emailRequest){

        // 1️⃣ Generate the base reply (from your service)
        String reply = emailService.generateEmailReply(emailRequest);

        // 2️⃣ Apply tone logic (optional)
        String tone = emailRequest.getTone();
        if (tone != null) {
            switch (tone.toLowerCase()) {
                case "friendly":
                    reply = "Hey there! 😊\n\n" + reply + "\nLet me know if you need anything!";
                    break;
                case "casual":
                    reply = "Hi,\n\n" + reply + "\nCheers!";
                    break;
                case "professional":
                    reply = "Hello,\n\n" + reply + "\nRegards,\nYour Assistant";
                    break;
            }
        }

        // 3️⃣ Add emojis (if selected)
        if (emailRequest.isIncludeEmojis()) {
            reply = applyEmojis(reply, tone);
        }

        return ResponseEntity.ok(reply);
    }


    // -------------------------------
    // ACCURACY ENDPOINT
    // -------------------------------
    @PostMapping("/accuracy")
    public ResponseEntity<Integer> calculateAccuracy(@RequestBody AccuracyRequest req) {
        int accuracy = computeAccuracy(req.getPreviousReply(), req.getNewReply());
        return ResponseEntity.ok(accuracy);
    }


    // -------------------------------
    // UTILITY : Add emojis
    // -------------------------------
    private String applyEmojis(String text, String tone) {
        if (tone == null) return text;
        switch (tone.toLowerCase()) {
            case "friendly":
                return text + "\n\n😊✨👍";
            case "casual":
                return text + "\n\n🙂👌";
            case "professional":
                return text + "\n\n📌🔍";
            default:
                return text;
        }
    }


    // -------------------------------
    // UTILITY : Accuracy %
    // FIXED LOGIC ✔
    // -------------------------------
    private int computeAccuracy(String prev, String next) {

        // FIX → If no previous reply, always 100%
        if (prev == null || prev.isEmpty()) return 100;

        // FIX → If new reply is totally different length (meaning new email)
        if (next == null || next.isEmpty()) return 100;

        // FIX → If length difference is too large (new mail), return 100%
        if (Math.abs(prev.length() - next.length()) > 20) return 100;

        int matches = 0;
        int length = Math.min(prev.length(), next.length());

        for (int i = 0; i < length; i++) {
            if (prev.charAt(i) == next.charAt(i)) matches++;
        }

        return (int) Math.round((matches * 100.0) / length);
    }
}



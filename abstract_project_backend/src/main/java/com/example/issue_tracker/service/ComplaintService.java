package com.example.issue_tracker.service;

import com.example.issue_tracker.model.Complaint;
import com.example.issue_tracker.model.IssueStatus;
import com.example.issue_tracker.repository.ComplaintRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ComplaintService {

    private final ComplaintRepository complaintRepository;
    private final AiService aiService;

    public ComplaintService(ComplaintRepository complaintRepository, AiService aiService) {
        this.complaintRepository = complaintRepository;
        this.aiService = aiService;
    }

    public List<Complaint> getAllComplaints() {
        return complaintRepository.findAllByOrderByCreatedAtDesc();
    }

    public Complaint getComplaintById(Long id) {
        return complaintRepository.findById(id).orElseThrow(() -> new RuntimeException("Complaint not found"));
    }

    public Complaint createComplaint(Complaint complaint) {
        return complaintRepository.save(complaint);
    }

    public Complaint updateComplaintStatus(Long id, IssueStatus status) {
        Complaint complaint = getComplaintById(id);
        complaint.setStatus(status);
        return complaintRepository.save(complaint);
    }

    public Complaint completeComplaint(Long id, String proofImageUrl, String completionDescription) {
        Complaint complaint = getComplaintById(id);
        
        // AI Verification Step
        boolean isVerified = aiService.verifyProof(proofImageUrl, completionDescription);
        
        if (!isVerified) {
            throw new RuntimeException("AI Verification Failed: The submitted proof does not meet the requirements.");
        }

        complaint.setStatus(IssueStatus.RESOLVED);
        complaint.setCompletedImageUrl(proofImageUrl);
        complaint.setCompletionDescription(completionDescription);
        return complaintRepository.save(complaint);
    }
}

package ir.ac.ut.ece.ie.miobook.exceptions;

public class MultipleReviewsFoundException extends RuntimeException {

    private static final String ERROR_CODE = "MULTIPLE_REVIEWS_FOUND";

    public MultipleReviewsFoundException(String bookTitle) {
        super(String.format("Error [%s]: Multiple reviews found for book '%s' by this user. Please contact the administrator.", ERROR_CODE, bookTitle));
    }

    public String getErrorCode() {
        return ERROR_CODE;
    }
}

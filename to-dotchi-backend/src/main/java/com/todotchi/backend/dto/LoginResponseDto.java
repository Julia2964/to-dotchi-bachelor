
package com.todotchi.backend.dto;

/**
 * DTO returned after a user logs in or creates an account.
 * Contains basic account info and optional ToDotchi data.
 */
public class LoginResponseDto {
    private int accountId;
    private boolean hasToDotchi;
    private ToDotchiDto toDotchi;
    private String token;


    /**
     * Creates a new LoginResponseDto.
     *
     * @param accountId   ID of user's account
     * @param hasToDotchi  true if user already has ToDotchi
     * @param toDotchi     user's ToDotchi data (if exists), otherwise null
     */
    public LoginResponseDto(int accountId, boolean hasToDotchi, ToDotchiDto toDotchi, String token) {
        this.accountId = accountId;
        this.hasToDotchi = hasToDotchi;
        this.toDotchi = toDotchi;
        this.token = token;
    }

    /**
     * @return user's account ID
     */
    public int getAccountId() {
        return accountId;
    }

    /**
     * @return true if user has existing ToDotchi, false otherwise
     */
    public boolean isHasToDotchi() {
        return hasToDotchi;
    }

    /**
     * @return ToDotchi data if available, otherwise null
     */
    public ToDotchiDto getToDotchi() {
        return toDotchi;
    }

    /**
     * @return token if available, otherwise null
     */
    public String getToken() {
        return token;
    }

    /**
     * sets token
     */
    public void setToken(String token) {
        this.token = token;
    }
}

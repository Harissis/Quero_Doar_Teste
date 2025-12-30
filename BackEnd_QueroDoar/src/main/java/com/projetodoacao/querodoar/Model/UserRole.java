package com.projetodoacao.querodoar.Model;

public enum UserRole {
    Admin("admin"),
    Users("users");

    private String role;

    UserRole (String role){
        this.role = role;
    }

    public String getRole (){
        return role;
    }


}

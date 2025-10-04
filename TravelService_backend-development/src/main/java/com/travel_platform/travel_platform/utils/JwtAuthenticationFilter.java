package com.travel_platform.travel_platform.utils;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.travel_platform.travel_platform.dto.UserIdentityDetails;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.apache.commons.lang3.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.InsufficientAuthenticationException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {
    @Autowired
    private JwtUtil jwtUtil;

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {
        String token = getTokenFromRequest(request);
        try{
        if (!StringUtils.isEmpty(token) && jwtUtil.validateToken(token, getUsernameFromToken(token))) {
            long userId = jwtUtil.extractUserId(token);
            UserIdentityDetails userIdentityDetails = new UserIdentityDetails(getUsernameFromToken(token), userId, List.of());
            UsernamePasswordAuthenticationToken authentication = new UsernamePasswordAuthenticationToken(userIdentityDetails, null, new ArrayList<>());
            SecurityContextHolder.getContext().setAuthentication(authentication);
        }
        filterChain.doFilter(request, response);
        } catch (Exception e) {
            throw new InsufficientAuthenticationException(e.getLocalizedMessage());
        }
    }

    private String getTokenFromRequest(HttpServletRequest request) {
        String token = request.getHeader("Authorization");
        if (token != null && token.startsWith("Bearer ")) {
            return token.substring(7);
        }
        return null;
    }

    private String getUsernameFromToken(String token) {
        return jwtUtil.extractToken(token);
    }

    private long getUserIdfromToken(String token){
        return jwtUtil.extractUserId(token);
    }
}


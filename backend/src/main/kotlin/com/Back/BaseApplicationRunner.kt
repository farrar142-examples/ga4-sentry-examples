package com.Back

import io.sentry.Sentry
import org.springframework.boot.ApplicationArguments
import org.springframework.boot.ApplicationRunner
import org.springframework.stereotype.Component

@Component
class BaseApplicationRunner : ApplicationRunner {
    override fun run(args: ApplicationArguments) {
        Sentry.captureMessage("Application started successfully!")
        try {
            throw RuntimeException("Test exception for Sentry!")
        } catch (e: Exception) {
            Sentry.captureException(e)
        }
        inner()
        println("ApplicationRunner executed: Application has started.")
    }

    fun inner() {
        try {
            throw RuntimeException("Inner method exception for Sentry!")
        } catch (e: Exception) {
            Sentry.captureException(e)
        }
        inner2()
    }

    fun inner2() {
        try {
            throw RuntimeException("abcdefghijklmnopqrstuvwxyz1234567890!@#\$%^&*()_+")
        } catch (e: Exception) {
            Sentry.captureException(e)
        }
    }
}

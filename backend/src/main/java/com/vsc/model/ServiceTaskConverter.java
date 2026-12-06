package com.vsc.model;

import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

/** Implements the JPA interface: one task per line as description|cost|done. */
@Converter
public class ServiceTaskConverter implements AttributeConverter<List<ServiceTask>, String> {
    @Override
    public String convertToDatabaseColumn(List<ServiceTask> tasks) {
        if (tasks == null) return "";
        return tasks.stream()
                .map(t -> t.description() + "|" + t.cost() + "|" + t.done())
                .collect(Collectors.joining("\n"));
    }

    @Override
    public List<ServiceTask> convertToEntityAttribute(String text) {
        if (text == null || text.isBlank()) return new ArrayList<>();
        return text.lines()
                .map(line -> line.split("\\|"))
                .map(p -> new ServiceTask(p[0], new BigDecimal(p[1]), Boolean.parseBoolean(p[2])))
                .collect(Collectors.toCollection(ArrayList::new));
    }
}

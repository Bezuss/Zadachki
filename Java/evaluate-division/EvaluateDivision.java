import java.util.*;

public class EvaluateDivision {

    static Map<String, Map<String, Double>> build(String[][] equations, double[] values) {
        Map<String, Map<String, Double>> graph = new HashMap<>();
        for (int i = 0; i < equations.length; i++) {
            String a = equations[i][0];
            String b = equations[i][1];
            graph.computeIfAbsent(a, k -> new HashMap<>()).put(b, values[i]);
            graph.computeIfAbsent(b, k -> new HashMap<>()).put(a, 1 / values[i]);
        }
        return graph;
    }

    static double search(Map<String, Map<String, Double>> graph, String from, String to, Set<String> seen) {
        if (from.equals(to)) {
            return 1.0;
        }
        seen.add(from);
        for (Map.Entry<String, Double> edge : graph.get(from).entrySet()) {
            if (seen.contains(edge.getKey())) {
                continue;
            }
            double rest = search(graph, edge.getKey(), to, seen);
            if (rest != -1.0) {
                return edge.getValue() * rest;
            }
        }
        return -1.0;
    }

    public static void main(String[] args) {
        String[][] equations = {{"a", "b"}, {"b", "c"}};
        double[] values = {2.0, 3.0};
        Map<String, Map<String, Double>> graph = build(equations, values);
        System.out.println(search(graph, "a", "c", new HashSet<>()));
        System.out.println(search(graph, "c", "a", new HashSet<>()));
    }
}

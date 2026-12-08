import java.util.HashSet;
import java.util.Set;

public class dynamicSlidingWindow {
    public static void main(String[] args){
        String s = "ababcabbc";
        System.out.println(dynamicSlidingWindow(s));
    }

    public static int dynamicSlidingWindow(String s) {
         Set<Character> window = new HashSet<>();
         int left = 0;
         int maxLength = 0;
         

          for(int i = 0; i < s.length(); i++) {
            char currentChar = s.charAt(i);
            while(window.contains(currentChar)){
                window.remove(s.charAt(left));
                left++;
            }
            window.add(currentChar);
            maxLength = Math.max(maxLength , i - left + 1);
          } 
         return maxLength;
    }
}

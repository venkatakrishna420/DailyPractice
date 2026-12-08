package recursion;
import java.util.*;
import java.util.ArrayList;
import java.util.List;

public class fibbonaci {
   public static void main (String[] args){
     Scanner sc = new Scanner(System.in);
     int n = sc.nextInt();
     int result = fibbonaciSeries(n);
    System.out.println(result);
   }
   public static void fibbonaciSeries(int n){
    if(n == 0 ){
        return 0;
    }
    if(n == 1 || n == 2){
        return 1;
    }
    
     return fibbonaciSeries(n-1) + fibbonaciSeries(n+1);;
   }
   
}

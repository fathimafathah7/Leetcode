/* Write your T-SQL query statement below */
SELECT e.name as Employee from
employee e 
inner join employee m 
on e.managerId=m.id
where e.salary > m.salary;
